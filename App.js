import React,{useState} from 'react';
function counter(){
const[count,setCount]=useState(0);
const handleIncrement=()=>{
setCount(count+1);
}
return(
<div style={{textAlign:'center',marginTop:'50px'}}>
<h2>React Counter Using useState</h2>
<p style={{font-size:'24px'}}Count:{count}</p>
<button onClick={handleIncrement}style={{margin:'10px',padding:'10px20px'}}
Increment
</button>
</div>
)
};
export default Counter;