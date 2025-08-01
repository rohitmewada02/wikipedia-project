import React, { useState } from 'react';

function App() {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState([]);
  const [searchinfo, setSearchinfo] = useState({});

  const handelsearch = async (e) => {
    e.preventDefault();

    if (search === '') return;

    const url = `https://en.wikipedia.org/w/api.php?origin=*&action=query&format=json&generator=search&gsrsearch=${search}&gsrlimit=10&prop=pageimages|extracts&exintro=true&explaintext=true&exsentences=2&piprop=thumbnail&pithumbsize=200`;

    const response = await fetch(url);
    const data = await response.json();

    const pages = data.query?.pages ? Object.values(data.query.pages) : [];
    setResult(pages);
    setSearchinfo(data.query?.searchinfo || {});
  };

  return (
    <div className='App'>
      <header>
        <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtwq36KrQavzojxdk_D-Y3283e_QFm3smiPw&s' />
        <h1>Wikipedia</h1>
        <form className='search-box' onSubmit={handelsearch}>
          <input
            type='search'
            placeholder='What are you looking for?'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </form>
        <p>Search results: {result.length}</p>
      </header>

      <div className='results'>
        {result.map((item) => (
          <div className='result' key={item.pageid}>
            <h3>
              <a href={`https://en.wikipedia.org/?curid=${item.pageid}`} target='_blank' rel='noreferrer'>
                {item.title}
              </a>
            </h3>
            {item.thumbnail?.source && (
              <img src={item.thumbnail.source} alt={item.title} style={{ width: '120px', borderRadius: '8px' }} />
            )}
            <p>{item.extract}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
