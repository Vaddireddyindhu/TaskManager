import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./store/slice/ReduxCounterSlice";

function ReduxCounter() {
    const value = useSelector((state) => state.ReduxCounter.count)
    const dispatch = useDispatch();
    function increaseValue() {
        dispatch(increment());
    }
    function decreaseValue() {
        dispatch(decrement());
    }
    function resetValue() {
        dispatch(reset());
    }

    return (
        <>
            <h1 className=" ">Redux Counter Component</h1>
            <div className="mt-5">{value}</div>
            <div className="mt-10 p-5">
                <button onClick={() => { increaseValue() }} className="">Increment</button>
                <button onClick={() => { decreaseValue() }}>Decrement</button>
                <button onClick={() => { resetValue() }}>Reset</button>
            </div>
            <h1 className="text-4xl font-bold text-blue-600">
                Tailwind v4 Working!
            </h1>
        </>
    )
}
export default ReduxCounter;