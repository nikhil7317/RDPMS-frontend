import axios from 'utils/axios';

export default class UserApi {
  constructor() {
    this.api_token = null;
    this.client = null;
    this.user = JSON.parse(localStorage.getItem('user'));
  }

  init = () => {
    this.client = axios.create({
      timeout: 31000,
    
    });

    return this.client;
  };

 

  getUsers = () => {
    return this.init().post('/user/fetch');
  };

}