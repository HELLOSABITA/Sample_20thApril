import { test, expect } from '@playwright/test';
import pet from '../../testData/pet.json';
import updatePet from '../../testData/updatePet.json';

test.describe('API-basic CRUD testing', () => {
    //const baseURL='https://restful-booker.herokuapp.com'

    test('Fetch all the Bookings', async({request}) => {
        const response = await request.get('/booking')
        const resStatus= response.status()
        console.log(resStatus)
        expect(response.status()).toBe(200)
        expect(response.ok()).toBeTruthy()
        const headers= response.headers()
        console.log('Headers......',headers['content-type'])
        expect(headers['content-type']).toEqual('application/json; charset=utf-8')
        const jsonData=await response.json()
        console.log('json data list....',jsonData)
        // expect(jsonData.firstname).toBe('Josh')
        // expect(jsonData.bookingdates.checkin).toBe('2018-01-01')


})
 test('Fetch  the Bookings details', async({request}) => {
        const response = await request.get('/booking/81')
        const resStatus= response.status()
        console.log(resStatus)
        expect(response.status()).toBe(200)
        expect(response.ok()).toBeTruthy()
        const headers= response.headers()
        console.log('Headers......',headers['content-type'])
        expect(headers['content-type']).toEqual('application/json; charset=utf-8')
        const jsonData=await response.json()
        console.log('json data list....',jsonData)
         expect(jsonData.firstname).toBe('Jane')
         expect(jsonData.bookingdates.checkin).toBe('2018-01-01')
 })
  test('Fetch  Pet  details', async({request}) => {
        const response = await request.get('https://petstore.swagger.io/v2/pet/548661')
        const resStatus= response.status()
        console.log(resStatus)
        expect(response.status()).toBe(200)
        expect(response.ok()).toBeTruthy()
        const headers= response.headers()
        console.log('Headers......',headers['content-type'])
       // expect(headers['content-type']).toEqual('application/json; charset=utf-8')
        const jsonData=await response.json()
        console.log('json data list....',jsonData)
         expect(jsonData.category.name).toBe('kangs name')
         expect(jsonData.tags[0].name).toBe('kangs tag 548661')
 })
  test('Create a new Pet', async({request}) => {
        const response = await request.post('https://petstore.swagger.io/v2/pet/', 
          {  headers:{
                'accept':'application/json',
                'Content-Type': 'application/json'            
        },
        data: pet
  })
      
        console.log(response.status())
        await expect(response).toBeOK()
         const jsonData=await response.json()

         console.log(await response.json())
         expect(response.status()).toBe(200)
          expect(jsonData.name).toBe('doggie')
          expect(jsonData.tags[1].name).toBe('Golden')
          expect (jsonData).toHaveProperty('name', 'doggie')
          expect (jsonData.status).toContain('available')
  })
  test('Update a Pet', async({request}) => {
        const response = await request.put('https://petstore.swagger.io/v2/pet/', 
          {  headers:{
                'accept':'application/json',
                'Content-Type': 'application/json'            
        },
        data: updatePet
  })
      
        console.log(response.status())
        await expect(response).toBeOK()
         const jsonData=await response.json()

         console.log(await response.json())
         expect(response.status()).toBe(200)
      //     expect(jsonData.name).toBe('doggie')
      expect(jsonData.tags[0].name).toBe('kangs tag 548661')
          expect (jsonData).toHaveProperty('name', 'Kitty')
      //     expect (jsonData.status).toContain('available')

  })
  test('Generate a Auth  Test ', async({request}) => {
        const response = await request.put('https://petstore.swagger.io/v2/pet/', 
          {  headers:{
                'accept':'application/json',
                'Content-Type': 'application/json'            
        },
        data: updatePet
  })
      
        console.log(response.status())
        await expect(response).toBeOK()
         const jsonData=await response.json()

         console.log(await response.json())
         expect(response.status()).toBe(200)
      //     expect(jsonData.name).toBe('doggie')
      expect(jsonData.tags[0].name).toBe('kangs tag 548661')
          expect (jsonData).toHaveProperty('name', 'Kitty')
      //     expect (jsonData.status).toContain('available')

  })

   test('Geereate a Token ', async({request}) => {
        let strToken:string
        const response = await request.post('/auth', {
            headers:{
                       'Content-Type': 'application/json'            
        },
        data:{
            "username":"admin",
            "password": "password123"  
          }
        })
        const resStatus= response.status()
        const jsonData= await response.json()
        console.log('Token generated..........', jsonData.token)
        strToken=jsonData.token
        const delResponse= await request.delete('/bookoing/81', {
             headers:{
                //'accept':'application/json',
                'Content-Type': 'application/json',  
                'Cookie':    'token='+ strToken     
        },       

        })
console.log(delResponse.status())
         
})
 test('Fetch All Users ', async({request}) => {
       
        const response = await request.get('https://reqres.in/api/users/4', {
            headers:{
                //'accept':'application/json',
                'x-api-key': 'reqres_e935237c065d40f384fcc759eb86b888'            
        }
      })
         const resStatus= response.status()
         console.log(resStatus)
        console.log( await response.json())

})
})