const AudioPlayer = require("./audio-player");
const VideoPlayer = require("./video-player");

class VideoPlayerAdapter extends AudioPlayer {
  constructor() {
    super()
    this.videoPlayer = new VideoPlayer()
  }

  playAudio(fileName) {
    console.log('Adapter in action: using VideoPLayer to reproduce audio.')
    this.videoPlayer.playMedia(fileName)
  }
}

module.exports = VideoPlayerAdapter