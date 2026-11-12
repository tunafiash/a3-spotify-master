import { Component, OnInit } from '@angular/core';
import { SpotifyService } from '../../services/spotify.service';

@Component({
    selector: 'app-about',
    templateUrl: './about.component.html',
    styleUrls: ['./about.component.css'],
    standalone: false
})
export class AboutComponent implements OnInit {
  name:string = null;
  profile_pic:string = "assets/unknown.jpg";
  profile_link:string = null;

  // injects the Spotify service
  constructor(private spotifyService: SpotifyService) { }

  ngOnInit() {
  }

  // Func that retrieves user profile information
  getAboutMeInfo() {
    console.log('button clicked');
    this.spotifyService.aboutMe().then((profile) => {
      console.log('profile:', profile);
      this.name = profile.name;
      this.profile_pic = profile.imageURL;
      this.profile_link = profile.spotifyProfile;
    });
  }
}
