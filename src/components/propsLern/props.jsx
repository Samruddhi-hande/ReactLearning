
import './props.css'
function propos(propos){
    return(
    
        <div className="parent">
                 <div className="card">
                    <img src="https://images.unsplash.com/photo-1796118703844-8d6da68edb45?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
            <h1>{propos.user},{propos.age}</h1>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.Iste . Corporis incidunt odio consequatur quasi.</p>
            <button> Follow  </button>
        </div>
        </div>
    
    )
}
export default propos;