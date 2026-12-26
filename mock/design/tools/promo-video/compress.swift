// 紹介動画（mp4）を LP 用に軽くする。映像は H.264、音は AAC。頭から順に再生できる形（faststart）で書き出す。元のファイルは変えない
// 使い方：
//   swiftc -O compress.swift -o /tmp/compress
//   /tmp/compress video <元.mp4> <出力.mp4> <幅> <高さ> <fps> <映像のビットレート> <音のビットレート>
//   /tmp/compress still <元.mp4> <出力.jpg> <秒> <幅> <画質 0〜1>      表紙などの静止画
// fps は元（60）を割り切れる数にする。30 なら 1 コマおきに使う
import AVFoundation
import ImageIO
import UniformTypeIdentifiers

let a = CommandLine.arguments
func stop(_ s: String) -> Never { FileHandle.standardError.write((s + "\n").data(using: .utf8)!); exit(1) }
guard a.count > 3 else { stop("使い方はこのファイルの頭を見る") }
let src = AVURLAsset(url: URL(fileURLWithPath: a[2])), out = URL(fileURLWithPath: a[3])
if FileManager.default.fileExists(atPath: out.path) { stop("出力先に同じ名前のファイルがある: \(out.path)") }

if a[1] == "still" {
  guard a.count == 7, let sec = Double(a[4]), let w = Double(a[5]), let q = Double(a[6]) else { stop("still の引数が違う") }
  let g = AVAssetImageGenerator(asset: src)
  g.requestedTimeToleranceBefore = .zero; g.requestedTimeToleranceAfter = .zero
  let full = try g.copyCGImage(at: CMTime(seconds: sec, preferredTimescale: 600), actualTime: nil)
  // maximumSize にまかせると高さが 1 画素欠けるので、自分で縮める
  let W = Int(w), H = Int((w * Double(full.height) / Double(full.width)).rounded())
  let ctx = CGContext(data: nil, width: W, height: H, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
  ctx.interpolationQuality = .high
  ctx.draw(full, in: CGRect(x: 0, y: 0, width: W, height: H))
  let img = ctx.makeImage()!
  let d = CGImageDestinationCreateWithURL(out as CFURL, UTType.jpeg.identifier as CFString, 1, nil)!
  CGImageDestinationAddImage(d, img, [kCGImageDestinationLossyCompressionQuality: q] as CFDictionary)
  guard CGImageDestinationFinalize(d) else { stop("静止画を書けない") }
  print("ok \(img.width)x\(img.height)")
  exit(0)
}

guard a[1] == "video", a.count == 9, let w = Int(a[4]), let h = Int(a[5]), let fps = Int(a[6]), let vbr = Int(a[7]), let abr = Int(a[8]) else { stop("video の引数が違う") }
guard let vt = src.tracks(withMediaType: .video).first, let at = src.tracks(withMediaType: .audio).first else { stop("映像か音が無い") }
let step = Int((Double(vt.nominalFrameRate) / Double(fps)).rounded())
guard step >= 1, abs(Double(vt.nominalFrameRate) / Double(step) - Double(fps)) < 0.1 else { stop("fps は元の \(vt.nominalFrameRate) を割り切れる数にする") }

let rd = try AVAssetReader(asset: src)
let vo = AVAssetReaderTrackOutput(track: vt, outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange])
let ao = AVAssetReaderTrackOutput(track: at, outputSettings: [AVFormatIDKey: kAudioFormatLinearPCM, AVLinearPCMBitDepthKey: 16, AVLinearPCMIsFloatKey: false, AVLinearPCMIsBigEndianKey: false, AVLinearPCMIsNonInterleaved: false])
vo.alwaysCopiesSampleData = false
rd.add(vo); rd.add(ao)

let wr = try AVAssetWriter(outputURL: out, fileType: .mp4)
wr.shouldOptimizeForNetworkUse = true
let vi = AVAssetWriterInput(mediaType: .video, outputSettings: [
  AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: w, AVVideoHeightKey: h, AVVideoScalingModeKey: AVVideoScalingModeResizeAspect,
  AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: vbr, AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel, AVVideoH264EntropyModeKey: AVVideoH264EntropyModeCABAC,
    AVVideoMaxKeyFrameIntervalKey: fps * 4, AVVideoExpectedSourceFrameRateKey: fps, AVVideoAllowFrameReorderingKey: true],
  AVVideoColorPropertiesKey: [AVVideoColorPrimariesKey: AVVideoColorPrimaries_ITU_R_709_2, AVVideoTransferFunctionKey: AVVideoTransferFunction_ITU_R_709_2, AVVideoYCbCrMatrixKey: AVVideoYCbCrMatrix_ITU_R_709_2]])
let ai = AVAssetWriterInput(mediaType: .audio, outputSettings: [AVFormatIDKey: kAudioFormatMPEG4AAC, AVSampleRateKey: 48000, AVNumberOfChannelsKey: 2, AVEncoderBitRateKey: abr])
wr.add(vi); wr.add(ai)
guard rd.startReading(), wr.startWriting() else { stop("始められない \(String(describing: rd.error ?? wr.error))") }
wr.startSession(atSourceTime: .zero)

let g = DispatchGroup()
var n = 0, kept = 0
g.enter(); vi.requestMediaDataWhenReady(on: DispatchQueue(label: "v")) {
  while vi.isReadyForMoreMediaData {
    guard let s = vo.copyNextSampleBuffer() else { vi.markAsFinished(); g.leave(); return }
    if n % step == 0 { if !vi.append(s) { stop("映像を書けない \(String(describing: wr.error))") }; kept += 1 }
    n += 1
  }
}
g.enter(); ai.requestMediaDataWhenReady(on: DispatchQueue(label: "a")) {
  while ai.isReadyForMoreMediaData {
    guard let s = ao.copyNextSampleBuffer() else { ai.markAsFinished(); g.leave(); return }
    if !ai.append(s) { stop("音を書けない \(String(describing: wr.error))") }
  }
}
g.wait()
guard rd.status == .completed else { stop("最後まで読めなかった \(String(describing: rd.error))") }
let sem = DispatchSemaphore(value: 0); wr.finishWriting { sem.signal() }; sem.wait()
guard wr.status == .completed else { stop("失敗 \(String(describing: wr.error))") }
let size = (try? FileManager.default.attributesOfItem(atPath: out.path)[.size] as? Int) ?? 0
print(String(format: "ok %d コマ → %d コマ、%.1f MB", n, kept, Double(size) / 1_000_000))
