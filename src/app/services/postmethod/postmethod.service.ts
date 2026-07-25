import { Injectable } from '@angular/core';
import axios from 'axios';
import { ApiResponse } from '../../request/ApiResponse';
@Injectable({
  providedIn: 'root'
})
export class PostmethodService {

  constructor() { }

  public async localApiCalls(url: string) {
    let apiResponse: ApiResponse;
    const uri = url;
    try {
      apiResponse = await axios.post(uri).then((response) => {
        if (response.status === 200) {
          const result: ApiResponse = new ApiResponse();
          result.message = "success";
          result.status = 0;
          result.data = response.data;
          return result;
        } else {
          const result: ApiResponse = new ApiResponse();
          result.message = "failed";
          result.status = 1;
          return result;
        }
      })
    } catch (error) {
      const result: ApiResponse = new ApiResponse();
      result.message = "somthing went wrong";
      result.status = 1;
      return result;
    } finally {
      return apiResponse;
    }
  }
}
