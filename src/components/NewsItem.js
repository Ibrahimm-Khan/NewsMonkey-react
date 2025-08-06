
import React, { Component } from 'react'
export class NewsItem extends Component {
  render() {
    let {title , description , ImageUrl , newsUrl , author , date , source , BadgeColor} = this.props
    return (
        <>
     <div className="card">
      <span className={`position-absolute top-0  badge rounded-pill bg-${BadgeColor}`} style={{zIndex: '1' , right:0 }}>{source}</span>

  <img src={!ImageUrl?"https://dims.apnews.com/dims4/default/dcac1a4/2147483647/strip/true/crop/700x394+0+28/resize/1440x810!/quality/90/?url=https%3A%2F%2Fassets.apnews.com%2F90%2F29%2F4e3c1cc7446089a9101a7bdff4c8%2Fdefaultshareimage-copy.png":ImageUrl} className="card-img-top" alt="..."/>

  <div className="card-body">
    <h5 className="card-title">{title}</h5>
    <p className="card-text">{description}</p>
    <a href={newsUrl} className="btn btn-sm btn-primary">Read more</a>
  </div>
  <div className="card-footer">
      <small className="text-body-secondary">By {author?author:"Unknown"} on {new Date(date).toLocaleString()}</small>
    </div>
</div>
     </>
    ) 
  }
}
export default NewsItem;
