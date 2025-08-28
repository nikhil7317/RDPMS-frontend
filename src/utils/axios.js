import axios from 'axios';

const serviceToken = window.localStorage.getItem('serviceToken'); // actual token
//console.log('serviceTokenaxios',serviceToken);
const store=JSON.parse(localStorage.getItem("store"))||[]
const sectionList=store['sectionList'];
const selectedSectionIndex=store['selectedSection'];
console.log(selectedSectionIndex)


const axiosServices = axios.create({
  // baseURL:'https://testapi.railiotcloud.com/',
   baseURL: 'http://localhost:5050/',
  //baseURL:'http://192.168.1.168/',
  // baseURL:'http://122.160.48.7:5050/',
  //baseURL:'https://4cae-223-178-34-252.ngrok-free.app/',
  //  baseURL:'http://122.160.48.7:2390/',
     //baseURL:'https://122.160.48.7:5050/',

   //  baseURL:'https://back.railiotcloud.com/',
   //  withCredentials: true,
  //crossDomain: true

});

 


// ==============================|| AXIOS - FOR JWT SERVICES ||============================== //
// Add authorization header if token exists
if (serviceToken) {
  axiosServices.defaults.headers.common['Authorization'] = `Bearer ${serviceToken}`;
}

if(sectionList&&sectionList.length>0){
  axiosServices.defaults.headers.common['section'] = sectionList[selectedSectionIndex];

}else{
  axiosServices.defaults.headers.common['section'] = 'all';
  console.log("else"+sectionList)
}



// axiosService.interceptors.response.use(
//   (response) => response,
//   (error) => Promise.reject((error.response && error.response.data) || error)
// );
axiosServices.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Axios Error:', error);
    return Promise.reject((error.response && error.response.data) || error);
  }
);
export default axiosServices;
