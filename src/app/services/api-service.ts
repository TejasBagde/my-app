import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { formArrayModelReq } from '../models/formArrayModel';

@Injectable({
  providedIn: 'root',
})
export class ApiService {

  apiUrl: string = 'http://localhost:3000/';

  constructor(private http: HttpClient) {}

  getUser() {
    const url = this.apiUrl + 'users';
    return this.http.get(url);
  }

  addUser(userObj: formArrayModelReq){
    const url = this.apiUrl + 'users';
    return this.http.post(url, userObj);
  }

  updateUser(userId: formArrayModelReq['id'],  userDetails: formArrayModelReq){
    const url = this.apiUrl + 'users/' + userId;
    return this.http.put(url, userDetails);
  }

  deleteUser(userId: formArrayModelReq['id']){
    const url = this.apiUrl + 'users/' + userId;
    return this.http.delete(url);
  }

}
