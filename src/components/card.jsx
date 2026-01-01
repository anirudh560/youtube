function Card (props){
    return (
        <div>
            <>
            <div class="card" >
  <img src={props.logo} class="card-img-top" className="img2" ></img>
  <div class="card-body">
    <h5 class="card-title">{props.title}</h5>
    <p class="card-text">VERY INTRESTING LITE NOVEL POPULAR.</p>
    <a href="#" class="btn btn-primary">ESCAPE REALITY</a>
  </div>
</div>
            </>
            
        </div>
    )
    ;
}
export default Card