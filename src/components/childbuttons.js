function Childbuttons(props){
    return(<div>
        <button onclick={props.increase}>increment</button>
        <button onClick={props.decrease}>decrement</button>
    </div>)

}
export default Childbuttons;