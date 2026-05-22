## React Component

```
type Props = {
  name: string;
};

function UserCard({ name }: Props) {
  return <h1>{name}</h1>;
}
```


## useState Types

```
const [count, setCount] = useState<number>(0);
```


## Event Types

```
function handleClick(
  e: React.MouseEvent<HTMLButtonElement>
) {
  console.log(e);
}
```

## Form Input Type
```
function handleChange(
  e: React.ChangeEvent<HTMLInputElement>
) {
  console.log(e.target.value);
}
```