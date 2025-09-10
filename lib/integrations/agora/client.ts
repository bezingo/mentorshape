import AgoraRTC, { 
  IAgoraRTCClient, 
  ICameraVideoTrack, 
  IMicrophoneAudioTrack,
  IRemoteVideoTrack,
  IRemoteAudioTrack,
  UID
} from 'agora-rtc-sdk-ng'

export interface AgoraConfig {
  appId: string
  channel: string
  token?: string
  uid?: UID
}

export interface MediaTracks {
  videoTrack?: ICameraVideoTrack
  audioTrack?: IMicrophoneAudioTrack
}

export class AgoraVideoClient {
  private client: IAgoraRTCClient
  private localTracks: MediaTracks = {}
  private remoteUsers: Map<UID, { videoTrack?: IRemoteVideoTrack, audioTrack?: IRemoteAudioTrack }> = new Map()

  constructor(private config: AgoraConfig) {
    this.client = AgoraRTC.createClient({ 
      mode: 'rtc', 
      codec: 'vp8' 
    })
    this.setupEventHandlers()
  }

  private setupEventHandlers() {
    this.client.on('user-published', async (user, mediaType) => {
      await this.client.subscribe(user, mediaType)
      
      if (mediaType === 'video') {
        const remoteVideoTrack = user.videoTrack
        if (remoteVideoTrack) {
          this.remoteUsers.set(user.uid, {
            ...this.remoteUsers.get(user.uid),
            videoTrack: remoteVideoTrack
          })
        }
      }

      if (mediaType === 'audio') {
        const remoteAudioTrack = user.audioTrack
        if (remoteAudioTrack) {
          remoteAudioTrack.play()
          this.remoteUsers.set(user.uid, {
            ...this.remoteUsers.get(user.uid),
            audioTrack: remoteAudioTrack
          })
        }
      }
    })

    this.client.on('user-unpublished', (user, mediaType) => {
      if (mediaType === 'video') {
        const remoteUser = this.remoteUsers.get(user.uid)
        if (remoteUser?.videoTrack) {
          remoteUser.videoTrack.stop()
        }
      }
    })

    this.client.on('user-left', (user) => {
      this.remoteUsers.delete(user.uid)
    })
  }

  async join(): Promise<UID> {
    return await this.client.join(
      this.config.appId,
      this.config.channel,
      this.config.token || null,
      this.config.uid || null
    )
  }

  async createLocalTracks(): Promise<MediaTracks> {
    const [audioTrack, videoTrack] = await AgoraRTC.createMicrophoneAndCameraTracks()
    this.localTracks = { audioTrack, videoTrack }
    return this.localTracks
  }

  async publish(): Promise<void> {
    if (this.localTracks.audioTrack && this.localTracks.videoTrack) {
      await this.client.publish([this.localTracks.audioTrack, this.localTracks.videoTrack])
    }
  }

  async leave(): Promise<void> {
    if (this.localTracks.audioTrack) {
      this.localTracks.audioTrack.close()
    }
    if (this.localTracks.videoTrack) {
      this.localTracks.videoTrack.close()
    }
    await this.client.leave()
  }

  getRemoteUsers() {
    return this.remoteUsers
  }

  getLocalTracks() {
    return this.localTracks
  }

  async toggleMic(enabled: boolean): Promise<void> {
    if (this.localTracks.audioTrack) {
      await this.localTracks.audioTrack.setEnabled(enabled)
    }
  }

  async toggleCamera(enabled: boolean): Promise<void> {
    if (this.localTracks.videoTrack) {
      await this.localTracks.videoTrack.setEnabled(enabled)
    }
  }
}
