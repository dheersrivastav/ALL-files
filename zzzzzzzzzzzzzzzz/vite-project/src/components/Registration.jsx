// // import React, { useState } from 'react'

// // function Registration() {

// // const[firstName,setFirstName]=useState('')
// // const[lastName,setLastName]=useState('')
// // const[email,setEmail]=useState('')
// // const[password,setPassword]=useState('')
// // const[number,setNumber]=useState('')

// // const handleSubmit=(e)=>{
// //       console.log('data')
// //       e.preventDefault()
// // }


// //   return (

// //     <>
// //     <div className='flex max-w-[1320px] mx-auto justify-center items-center'>
// // <form onSubmit={handleSubmit} >
// // <label htmlFor='firstName'>first Name</label>
// // <input 
// // type='text'
// // placeholder='enter name '
// // name='firstName'
// // />

// // <label htmlFor='Lastname'>Last Name</label>
// // <input 
// // type='text'
// // placeholder='enter name '
// // name='LastName'
// // />

// // <label htmlFor='name'>Email</label>
// // <input 
// // type='email'
// // placeholder='enter name '
// // name='firstName'
// // />

// // <label htmlFor='password'>Password</label>
// // <input 
// // type='password'
// // placeholder='enter name '
// // name='password'
// // />

// // <button type='submit'>Submit</button>
// // </form>
// //     </div>

// //     </>
// //   )
// // }

// // export default Registration

// import React, { useState } from 'react';
// import {useFormik, validateYupSchema} from "formik"
// import * as Yup from "yup"


// const initialValues={
//   name:"",
//   lastName:"",
//   email:"",
//   number:""
// }

// const validationSchema= Yup.object({
//   name:Yup.string().min(2).max(50).required("please enter name"),
//   lastName:Yup.string().min(2).max(50).required("please enter last name"),
//   email:Yup.string().min(2).max(50).required("please enter your email"),
//   number:Yup.string().min(2).max(50).required("please enter your number"),

// })


// function Registration() {


//   const {values,errors,touched,handleBlur,handleChange,handleSubmit} =  useFormik({
//     initialValues:initialValues,
//     validationSchema,
//     onSubmit:(values)=>{
//     console.log(values)
//     }
//   })

//   // console.log(Formik)

  
//     const[user,setUser]=useState({

//         name :"",
//         lastName :"",
//         email:"",
//         number:"",
      

//     })
// //   const [name, setName] = useState('');
// //   const [lastName, setLastName] = useState('');
// //   const [email, setEmail] = useState('');
// //   const [number, setNumber] = useState('');

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;

//     // setUser((dheer)=>console.log(dheer))//previous state ko get krta hai
//     console.log(user); 

//     setUser((prev)=>({...prev, [name]:value}))


// //     switch (name) {
// //       case 'name':
// //         setName(value);
// //         break;
// //       case 'lastName':
// //         setLastName(value);
// //         break;
// //       case 'email':
// //         setEmail(value);
// //         break;
// //       case 'number':
// //         setNumber(value);
// //         break;
// //       default:
// //         break;
// //     }
//   };

//   const handleFormSubmit = (e) => {
//     e.preventDefault();
//     console.log(user)

//     //uncontrolled components
//     const uncontrolled= document.querySelector('#name').value
//     console.log('❤️❤️',uncontrolled)

//     // const formData = {
//     //     name: user.name,
//     //     lastName: user.lastName,
//     //     email: user.email,
//     //     number: user.number,
//     // };

//     // console.log(formData);
//   };

//   return (
//     <div className='border border-amber-200 flex justify-center items-center p-4'>
//       <form onSubmit={handleFormSubmit}>
//         <label htmlFor='name'>Name</label>
//         <input
//           type='text'
//           id='name'
//           placeholder='write name'
//           name='name'
//           value={user.name}
//           // onChange={handleInputChange}
//           onChange={handleChange}
//         />
//        {touched.name && <p>{errors.name}</p>}
//         <br /><br />

//         <label htmlFor='lastName'>Last Name</label>
//         <input
//           type='text'
//           placeholder='write last name'
//           name='lastName'
//           value={user.lastName}
//           // onChange={handleInputChange}
//           onChange={handleChange}
//         />
//         <br /><br />

//         <label htmlFor='email'>Email</label>
//         <input
//           type='email'
//           placeholder='write email'
//           name='email'
//           value={user.email}
//           // onChange={handleInputChange}
//           onChange={handleChange}
//         />
//         <br /><br />

//         <label htmlFor='number'>Number</label>
//         <input
//           type='number'
//           placeholder='write number'
//           name='number'
//           value={user.number}
//           // onChange={handleInputChange}
//           onChange={handleChange}
//         />
//         <br /><br />

//         <button type='submit'>Submit</button>
//       </form>
//     </div>
//   );
// }

// export default Registration;



import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const initialValues = {
  name: '',
  lastName: '',
  email: '',
  number: ''
};

const validationSchema = Yup.object({
  name: Yup.string().min(2).max(50).required("Please enter name"),
  lastName: Yup.string().min(2).max(50).required("Please enter last name"),
  email: Yup.string().email("Invalid email").required("Please enter your email"),
  number: Yup.string().min(10).max(15).required("Please enter your number"),
});

function Registration() {
  const { values, errors, touched, handleBlur, handleChange, handleSubmit } = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      console.log("Submitted values:", values);
    }
  });

  return (
    <div className='border border-amber-200 flex justify-center items-center p-4'>
      <form onSubmit={handleSubmit}>
        <label htmlFor='name'>Name</label>
        <input
          type='text'
          id='name'
          name='name'
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.name && <p>{errors.name}</p>}
        <br /><br />

        <label htmlFor='lastName'>Last Name</label>
        <input
          type='text'
          name='lastName'
          value={values.lastName}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.lastName && <p>{errors.lastName}</p>}
        <br /><br />

        <label htmlFor='email'>Email</label>
        <input
          type='email'
          name='email'
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.email && <p>{errors.email}</p>}
        <br /><br />

        <label htmlFor='number'>Number</label>
        <input
          type='text'
          name='number'
          value={values.number}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.number && <p>{errors.number}</p>}
        <br /><br />

        <button type='submit'>Submit</button>
      </form>
    </div>
  );
}

export default Registration;
