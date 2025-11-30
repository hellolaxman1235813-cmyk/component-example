
export default function Example() {
  const [data, setData] = useState([]);

  useEffect(() => {
    console.log("Component rendered");
  }, []); // empty [] = run only once

  return <h1>Check Console</h1>;
}