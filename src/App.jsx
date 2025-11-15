import { useState, useEffect} from "react";




function App() {
 
  const [apiData , setApiData] = useState([]);
  const [page , setPage] = useState(1);
  const [totalPages , setTotalPages] = useState(0);
  // console.log(totalPages/10);
  // console.log(apiData);
  
  async function fetchData(){
    let resp =await  fetch(`https://dummyjson.com/products?limit=10&skip=${page*10 -10}`);
    // console.log(resp);
    let data = await resp.json();
    // console.log(data);
    setTotalPages(data.total);
    setApiData(data.products);

    console.log(data.products);
  }
  useEffect(()=>{
    fetchData();
  },[page]);

  function pageHandler(pageNumber){
    console.log(pageNumber);
    if(pageNumber <= 0 || pageNumber > Math.ceil(totalPages /10)){
      return;
    }
    setPage(pageNumber);
  }
  


  return (
    <>
      {
        apiData && apiData.length > 0 &&
        <div className="outer">
        <div className="products">
          
              {
                apiData.map((product,i)=>
                  <div className="single_product" key={i}>
                  <img src={product.thumbnail} alt={product.title}></img>
                  <span>{product.title}</span>
                 </div>
                )
              }
          
        </div>
        <div className="footer">
              {page > 0 && <span onClick={()=>{pageHandler(page-1)}} >👈</span>}
              {[...Array(Math.ceil(totalPages/10))].map((_,i)=>{
                  // console.log(apiData.length);
                  return <span key={i}  onClick={()=>{pageHandler(i+1)}} className = {page==i+1 ? "selected_page" : ""}>{i+1}</span>
              })}
              {page < Math.ceil(totalPages /10) && <span onClick={()=>{pageHandler(page+1)}} >👉</span>}
        </div>
        </div>
      }
      
    </>
  )
}

export default App;
