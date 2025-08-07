import './App.css';
import React, { useState} from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import News from './components/News';
import LoadingBar from "react-top-loading-bar";

export default function App () {

  const [progress , setProgress] = useState(0);
 
  const pageSize= 6;
  const apiKey = process.env.REACT_APP_NEWS_API 


  
    return (
     <>
    <Router> 
       <LoadingBar
        color="#f11946"
        progress={progress}
      />
     <NavBar/>
       <Routes>
    <Route path='/' element={<News apiKey = {apiKey} setProgress= {setProgress} key='general'  pageSize={pageSize} country = 'us' category = 'general' BadgeColor = 'secondary'/>}/>  

 <Route path='/business' element={<News apiKey = {apiKey} setProgress= {setProgress}key='business'  pageSize={pageSize} country = 'us' category = 'business' BadgeColor = 'primary'/>}/>

<Route path='/entertainment' element={<News apiKey = {apiKey} setProgress= {setProgress} key='entertainment' pageSize={pageSize} country = 'us' category = 'entertainment' BadgeColor = 'warning'/>}/>

<Route path='/general' element={<News apiKey = {apiKey} setProgress= {setProgress} key='general' pageSize={pageSize} country = 'us' category = 'general' BadgeColor = 'secondary'/>}/>

<Route path='/health' element={<News apiKey = {apiKey} setProgress= {setProgress} key='health' pageSize={pageSize} country = 'us' category = 'health' BadgeColor = 'success'/>}/>

<Route path='/science' element={<News apiKey = {apiKey} setProgress= {setProgress} key='science'  pageSize={pageSize} country = 'us' category = 'science' BadgeColor = 'info'/>}/>

<Route path='/sports' element={<News apiKey = {apiKey} setProgress= {setProgress} key='sports'  pageSize={pageSize} country = 'us' category = 'sports' BadgeColor = 'danger'/>}/>

<Route path='/technology' element={<News apiKey = {apiKey} setProgress= {setProgress} key='technology'  pageSize={pageSize} country = 'us' category = 'technology' BadgeColor = 'dark'/>}/>
    </Routes>
  </Router> 
    </>
    )
  }


