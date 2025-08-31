import axios from "axios"



export const CommonApi=(httpRequest,url,reqBody)=>{
    const reqConfig={
        method : httpRequest,
        url,
        data :reqBody
    }
    return axios (reqConfig).then((res)=>{
        return res
    }).catch((err)=>{
        return err
    })
       
    
}