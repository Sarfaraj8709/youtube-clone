export const API_KEY = 'AIzaSyDOS4gJCYZA4OAP4C57xzlNjdd0GBjHDsA'

export const valueConvertor = (value) =>{
     if(value>=1000000){
        return Math.floor(value/1000000)+"M"
     }
      if(value>=1000){
        return Math.floor(value/1000)+"K"
     }
     else return value;
}