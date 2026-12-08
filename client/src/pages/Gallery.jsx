import { useEffect, useState } from 'react';
import api from '../services/api';
import { dummySettings } from '../data/dummy';
export default function Gallery(){
  const [images,setImages]=useState(dummySettings.gallery);
  useEffect(()=>{ api.get('/public/gallery').then(r=>{ if(r.data?.length) setImages(r.data); }).catch(()=>{}); },[]);
  return (<section className="section container"><p className="eyebrow center">Gallery</p><h1 className="center">Inside the Palace</h1>
    <div className="gallery-grid">{images.map((src,i)=><img key={i} src={src} alt={`Hotel view ${i+1}`}/>)}</div></section>);
}
