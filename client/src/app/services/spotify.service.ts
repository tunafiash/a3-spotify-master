import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { ArtistData } from '../data/artist-data';
import { AlbumData } from '../data/album-data';
import { TrackData } from '../data/track-data';
import { ResourceData } from '../data/resource-data';
import { ProfileData } from '../data/profile-data';

@Injectable({
  providedIn: 'root'
})
export class SpotifyService {
	expressBaseUrl:string = 'http://127.0.0.1:8888';

  constructor(private http:HttpClient) { }

  private sendRequestToExpress(endpoint:string):Promise<any> {
    var uri:string = this.expressBaseUrl + endpoint;

    //firstValueFrom generates a Promise for whatever is returned first from the GET request.
    //You shouldn't need to update this part.
    return firstValueFrom(this.http.get(uri)).then((response) => {
      return response;
    }, (err) => {
      return err;
    });
  }

  aboutMe():Promise<ProfileData> {
    //This line is sending a request to express, which returns a promise with some data. We're then parsing the data 
    return this.sendRequestToExpress('/me').then((data) => {
      return new ProfileData(data);
    });
  }

  searchFor(category:string, resource:string):Promise<ResourceData[]> {
    // sends request to express, returns array of relevant data type based on category (artist, track, album)

    var encodedResource = encodeURIComponent(resource);
    return this.sendRequestToExpress('/search/' + category + '/' + encodedResource).then((data) => {

      if (category == "artist") {
        return data.artists.items.map((item: any) => new ArtistData(item));
      }

      else if (category == "track") {
        return data.tracks.items.map((item: any) => new TrackData(item));
      }

      else if (category == "album") {
        return data.albums.items.map((item: any) => new AlbumData(item));
      }

      return [];
    });
  }

  getArtist(artistId:string):Promise<ArtistData> {
    // uses artist endpoint to make a request to express.
    var encodedArtist = encodeURIComponent(artistId);
    return this.sendRequestToExpress('/artist/' + encodedArtist).then((data) => {
      return new ArtistData(data);
    });
  }

  getTopTracksForArtist(artistId:string):Promise<TrackData[]> {
    // uses the top tracks endpoint to make a request to express.
    return this.sendRequestToExpress('/artist-top-tracks/' + artistId).then((data) => {
      return data.tracks.map((item: any) => new TrackData(item));
    });
  }

  getAlbumsForArtist(artistId:string):Promise<AlbumData[]> {
    // uses the albums for an artist endpoint to make a request to express.
    return this.sendRequestToExpress('/artist-albums/' + artistId).then((data) => {
      return data.items.map((item: any) => new AlbumData(item));
    });
  }

  getAlbum(albumId:string):Promise<AlbumData> {
    // uses the album endpoint to make a request to express.
    return this.sendRequestToExpress('/album/' + albumId).then((data) => {
      return new AlbumData(data);
    });
  }

  getTracksForAlbum(albumId:string):Promise<TrackData[]> {
    // uses the tracks for album endpoint to make a request to express.
    return this.sendRequestToExpress('/album-tracks/' + albumId).then((data) => {
      return data.items.map((item: any) => new TrackData(item));
    });
  }

  getTrack(trackId:string):Promise<TrackData> {
    // uses the track endpoint to make a request to express.
    return this.sendRequestToExpress('/track/' + trackId).then((data) => {
      return new TrackData(data);
    });
  }
}