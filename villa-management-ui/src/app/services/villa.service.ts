import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
providedIn:'root'
})
export class VillaService{

apiUrl='https://localhost:7205/api/VillaAPI';

constructor(private http:HttpClient){}

getAllVillas(){
return this.http.get(this.apiUrl);
}

getVillaById(id:number){
return this.http.get(this.apiUrl+'/'+id);
}

createVilla(data:any){
return this.http.post(this.apiUrl,data);
}

updateVilla(id:number,data:any){
return this.http.put(this.apiUrl+'/'+id,data);
}

deleteVilla(id:number){
return this.http.delete(this.apiUrl+'/'+id);
}
}