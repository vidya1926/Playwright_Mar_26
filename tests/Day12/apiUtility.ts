import { APIRequestContext } from "@playwright/test";
import {faker} from '@faker-js/faker'



const grType="password"
const key="3MVG9rZjd7MXFdLhTFd7jYNtTiu5DzDqdNCte5DvFnv7tbIspjQ9CGPizYGUq7h6T69VSmfqxT9yY2NS7tz84"
const secret="09FE1EF4BDD93B17821073243A441F8A780A639C21D925B575C1112A3F5E0DBE"
const uname="gauthami.vn@testleaf.com"
const pwd="Testleaf@2026"
// let accToken:any
// let instUrl:any
// let tokenType:any
let Id:any

  

export async function generateToken(request:APIRequestContext){

     const response=await request.post(`https://login.salesforce.com/services/oauth2/token`,{
        headers:{
            "Content-Type":"application/x-www-form-urlencoded",
        },
        form:{
           "grant_type":grType,
           "client_id":key,
           "client_secret":secret,
           "username":uname,
           "password":pwd
        }
        })

        const res=await response.json()          
        return {
        accToken:res.access_token,
        instUrl:res.instance_url,
        tokenType:res.token_type
        }        
    }
export async function createResource(request:APIRequestContext){
    const res=await request.post(`${(await generateToken(request)).instUrl}/services/data/v66.0/sobjects/Lead`,{
    headers:{
        "Content-Type":"application/json",
        "Authorization":`${(await generateToken(request)).tokenType} ${(await generateToken(request)).accToken}`
        },
        data:{
            "lastname":faker.person.lastName(),
             "company":faker.company.buzzNoun()
        }
  })
    const responseBody=await res.json()
    console.log(responseBody)
    Id=responseBody.id
    }

    
export async function FetchResource(request:APIRequestContext){
    const res=await request.get(`${(await generateToken(request)).instUrl}/services/data/v66.0/sobjects/Lead/${Id}`,{
    headers:{
        "Content-Type":"application/json",
        "Authorization":`${(await generateToken(request)).tokenType} ${(await generateToken(request)).accToken}`
        },
         })
    const responseBody=await res.json()
   return responseBody.LastName
    
    }


    
    
export async function updateResource(request:APIRequestContext){
    const res=await request.patch(`${(await generateToken(request)).instUrl}/services/data/v66.0/sobjects/Lead/${Id}`,{
    headers:{
        "Content-Type":"application/json",
        "Authorization":`${(await generateToken(request)).tokenType} ${(await generateToken(request)).accToken}`
        },
        data:{
            "firstname":faker.person.firstName()
                }
         })
    const responseBody=await res.json()
   return responseBody
    
    }