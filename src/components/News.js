import React, {useEffect , useState} from 'react'
import PropTypes from 'prop-types'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import InfiniteScroll from "react-infinite-scroll-component";

export default function News (props)  {

const [articles , setArticles] = useState([])
const [loading, setLoading] = useState(true)
const [page, setPage] = useState(1)
const [totalResults , setTotalResults] = useState(0)

const capitalize = (word)=>{
 return word.charAt(0).toUpperCase() + word.slice(1);
}


  const updateNews =   async () => {
    let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
  setLoading(true);
  let data = await fetch(url);
  props.setProgress(30);
  let parsedData =  await data.json();
    props.setProgress(60);

 setArticles(parsedData.articles);
 setTotalResults(parsedData.totalResults);
 setLoading(false);   
 props.setProgress(100);
  }


  useEffect(()=>{
 document.title = `${capitalize(props.category)} - NewsMonkey`; 
  updateNews();
  } , [] )




// const handlePrevClick =  async ()=>{
// console.log('prev');
//   setPage(page-1);
//   updateNews();
// }
// const handleNextClick = async ()=>{
//   console.log('next');
//   if(page+1 > Math.ceil(totalResults/props.pageSize)){}
//   else{
//       setPage(page+1);
//       updateNews()
// }
// }

const fetchMoreData = async () => {
 
 let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page+1}&pageSize=${props.pageSize}`;
  setPage(page+1);
  let data = await fetch(url);
  let parsedData =  await data.json();

  setArticles(articles.concat(parsedData.articles));
  setTotalResults( parsedData.totalResults);
}

    return (
      <>
        <h2 className='text-center my-3' style={{paddingTop:'60px'}}>NewsMonkey - Top Headlines - {capitalize(props.category)} </h2>
       {loading && <Spinner/>}
         <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length < totalResults}
          loader={<Spinner/>}
            scrollThreshold={0.9}
  style={{ overflow: 'visible' }}
        >
<div className="container">
     <div className="row my-3">
      {articles.map((element)=>{
        return  <div className="col-md-4 px-3 mb-4" key = {element.url}>
        <NewsItem title = {element.title} description = {element.description} ImageUrl = {element.urlToImage} newsUrl = {element.url} author = {element.author} date={element.publishedAt} source = {element.source.name}  BadgeColor={props.BadgeColor}/>
        </div>
      })}
      </div>
</div>
      </InfiniteScroll>
    </>
    )
}
    
  News.defaultProps = {
    country: 'in',
    pageSize: 5, 
    category: 'general',
}
News.propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number, 
    category: PropTypes.string,
}

