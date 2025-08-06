import './App.css';
import React, { Component } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import News from './components/News';
import LoadingBar from "react-top-loading-bar";

export default class App extends Component {
   state = {
    progress : 0
   }
 
   pageSize= 6;
  apiKey = process.env.REACT_APP_NEWS_API 

  setProgress = (hiProgress) => {
    this.setState({
         progress : hiProgress
    })
  }

   
  render() {
    return (
     <>
    <Router> 
       <LoadingBar
        color="#f11946"
        progress={this.state.progress}
      />
     <NavBar/>
       <Routes>
    <Route path='/' element={<News apiKey = {this.apiKey} setProgress= {this.setProgress} key='general'  pageSize={this.pageSize} country = 'us' category = 'general' BadgeColor = 'secondary'/>}/>   
 <Route path='/business' element={<News apiKey = {this.apiKey} setProgress= {this.setProgress}key='business'  pageSize={this.pageSize} country = 'us' category = 'business' BadgeColor = 'primary'/>}/>
<Route path='/entertainment' element={<News apiKey = {this.apiKey} setProgress= {this.setProgress} key='entertainment' pageSize={this.pageSize} country = 'us' category = 'entertainment' BadgeColor = 'warning'/>}/>
<Route path='/general' element={<News apiKey = {this.apiKey} setProgress= {this.setProgress} key='general' pageSize={this.pageSize} country = 'us' category = 'general' BadgeColor = 'secondary'/>}/>
<Route path='/health' element={<News apiKey = {this.apiKey} setProgress= {this.setProgress} key='health' pageSize={this.pageSize} country = 'us' category = 'health' BadgeColor = 'success'/>}/>
<Route path='/science' element={<News apiKey = {this.apiKey} setProgress= {this.setProgress} key='science'  pageSize={this.pageSize} country = 'us' category = 'science' BadgeColor = 'info'/>}/>
<Route path='/sports' element={<News apiKey = {this.apiKey} setProgress= {this.setProgress} key='sports'  pageSize={this.pageSize} country = 'us' category = 'sports' BadgeColor = 'danger'/>}/>
<Route path='/technology' element={<News apiKey = {this.apiKey} setProgress= {this.setProgress} key='technology'  pageSize={this.pageSize} country = 'us' category = 'technology' BadgeColor = 'dark'/>}/>
    </Routes>
  </Router> 
    </>
    )
  }
}

