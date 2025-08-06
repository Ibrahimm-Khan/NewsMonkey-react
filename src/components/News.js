import React, { Component } from 'react'
import PropTypes from 'prop-types'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import InfiniteScroll from "react-infinite-scroll-component";

export class News extends Component {
static defaultProps = {
    country: 'in',
    pageSize: 5, 
    category: 'general',
}
static propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number, 
    category: PropTypes.string,
}

capitalize = (word)=>{
 return word.charAt(0).toUpperCase() + word.slice(1);
}

  constructor(){
    super();
    this.state = {
      articles : [],
      page :1,
      totalResults : 0 , 
      loading : true
    }
  }

 async updateNews() {
    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;
  this.setState({ loading : true })
  let data = await fetch(url);
  this.props.setProgress(30);
  let parsedData =  await data.json();
    this.props.setProgress(60);
this.setState({
  articles : parsedData.articles ,
   totalResults : parsedData.totalResults,
  loading : false
    });
      this.props.setProgress(100);
  }

async componentDidMount(){
  document.title = `${this.capitalize(this.props.category)} - NewsMonkey`;  
     this.updateNews();
}


// handlePrevClick =  async ()=>{
// console.log('prev');
//     let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=08cdab6aa99543caad41acb00b1ce25f&page=${this.state.page - 1}&pageSize=${this.props.pageSize}`;
//         this.setState({ loading:true })
//   let data = await fetch(url);
//   let parsedData =  await data.json();
//   this.setState({
//     page : this.state.page - 1 ,
//     articles : parsedData.articles , 
//     loading : false
//   })
// }
// handleNextClick = async ()=>{
//   console.log('next');
//   if(this.state.page+1 > Math.ceil(this.state.totalResults/this.props.pageSize)){}
//   else{
//     let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=08cdab6aa99543caad41acb00b1ce25f&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;
//     this.setState({ loading:true })
//   let data = await fetch(url);
//   let parsedData =  await data.json();
//   this.setState({
//     page : this.state.page + 1 ,
//     articles : parsedData.articles , 
//     loading : false
//   })
// }
//}

fetchMoreData = async () => {
  const nextPage = this.state.page + 1;

 let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${nextPage}&pageSize=${this.props.pageSize}`;
  let data = await fetch(url);
  let parsedData =  await data.json();
this.setState({
   page: nextPage,
  articles : this.state.articles.concat(parsedData.articles) ,
   totalResults : parsedData.totalResults 
    });
}



  render() {
    return (
      <>
        <h2 className='text-center my-3' style={{paddingTop:'60px'}}>NewsMonkey - Top Headlines - {this.capitalize(this.props.category)} </h2>
       {this.state.loading && <Spinner/>}
         <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={this.state.articles.length < this.state.totalResults}
          loader={<Spinner/>}
            scrollThreshold={0.9}
  style={{ overflow: 'visible' }}
        >
<div className="container">
     <div className="row my-3">
      {this.state.articles.map((element)=>{
        return  <div className="col-md-4 px-3 mb-4" key = {element.url}>
        <NewsItem title = {element.title} description = {element.description} ImageUrl = {element.urlToImage} newsUrl = {element.url} author = {element.author} date={element.publishedAt} source = {element.source.name}  BadgeColor={this.props.BadgeColor}/>
        </div>
      })}
      </div>
</div>
      </InfiniteScroll>

    
    </>
    )
  }
}
export default News;

