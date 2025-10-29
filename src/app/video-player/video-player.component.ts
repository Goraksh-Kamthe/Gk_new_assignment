import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: any;
  }
}

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './video-player.component.html',
  styleUrls: ['./video-player.component.css'],
})
export class VideoPlayerComponent implements AfterViewInit {
  @ViewChild('ytPlayer') ytPlayer!: ElementRef<HTMLDivElement>;
  player: any;
  isPlaying = false;
  playbackRate = 1;

  ngAfterViewInit() {
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.body.appendChild(tag);
      window.onYouTubeIframeAPIReady = this.createPlayer.bind(this);
    } else {
      this.createPlayer();
    }
  }

  createPlayer() {
    this.player = new window.YT.Player(this.ytPlayer.nativeElement, {
      height: '360',
      width: '640',
      videoId: 'PbYOP8gJY_w',
      playerVars: { controls: 1 },
      events: {
        onStateChange: (event: any) => {
          this.isPlaying = event.data === window.YT.PlayerState.PLAYING;
        },
      },
    });
  }

  playVideo() {
    this.player?.playVideo();
  }

  pauseVideo() {
    this.player?.pauseVideo();
  }

  skip(seconds: number) {
    const t = this.player.getCurrentTime() + seconds;
    this.player.seekTo(t, true);
  }

  changeSpeed(event: Event) {
    const rate = parseFloat((event.target as HTMLSelectElement).value);
    this.player.setPlaybackRate(rate);
    this.playbackRate = rate;
  }
}
