const Book = (props) => {
    const {img, title, author, number} = props;
    console.log(props);

    return (
        <article className='book'>
            <img src={img} alt='Resim işte'/>
            <h2>{title}</h2>
            <button>Click Me!</button>
            <h4>{author}</h4>
            <span className="number">{`#${number+1}`}</span>
        </article>
    )
};

export default Book;