function Parent() {
    const getData = (data) => { console.log(data);
    };
 
    return <Child sendData = {getData} />;
}

function Child({sendData})
{
    return<button onClick={()=>sendData("Hello Priya!")}> Click Me </button>;
}
  
export default Parent