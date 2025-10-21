import { createContext, useState, useEffect } from "react";
import Post from '../Post';
import PostLayout from '../postLayout';
import { format } from 'date-fns';
import api from "../api/posts";
import EditPost from '../EditPost';
import { useNavigate } from "react-router-dom";
import useWindowSize from '../hooks/useWindowSize';
import useAxiosFetch from '../hooks/useAxiosFetch';



const DataContext = createContext({});

export const DataProvider = ({ children }) => {
    const [posts,setPosts] = useState([])
  const [search,setSearch] = useState('');
  const [searchResults,setSearchResults] = useState([]);
  const [postTitle,setPostTitle] = useState('');
  const [postBody,setPostBody] =useState('');
  const [editTitle,setEditTitle] = useState('');
  const [editBody,setEditBody] =useState('');
  const navigate = useNavigate()
  const{width}=useWindowSize()
  const {data,fetchError,isLoading} = useAxiosFetch('http://localhost:3500/posts');


  // useEffect(() =>{
  //   const fetchPosts = async() => {
  //     try {
  //       const response = await api.get('/posts');
  //       setPosts(response.data);
  //     } catch(err) {
  //       if(err.response){
  //         //Not in the 200 response
  //         console.log(err.response.data);
  //         console.log(err.response.status);
  //         console.log(err.response.headers)
  //        } else {
  //         console.log(`Error: ${err.message}`);
  //        }
  //     }
  //   }
  //   fetchPosts();
  // },[])

  useEffect(() => {
    setPosts(data);
  },[data])

  useEffect(()=>{
    const filterdResults = posts.filter((post) =>
    ((post.body).toLowerCase()).includes(search.toLocaleLowerCase())||
  ((post.title).toLocaleLowerCase()).includes(search.toLowerCase()));
  setSearchResults(filterdResults.reverse());
  },[posts,search])


  const handleSubmit = async (e) => {
  e.preventDefault();
  const id = posts.length ? posts[posts.length -1].id + 1 : 1;
  const datetime = format (new Date(),'MMMM dd ,yyyy pp');
  const newPost = {id, title: postTitle, datetime, body: postBody};

  try {
    const response = await api.post('/posts',newPost)
    const allposts= [...posts,response.data];
    setPosts(allposts);
    setPostTitle('');
    setPostBody('');
    navigate('/')
  } catch(err) {
          console.log(`Error: ${err.message}`);
      }
  }

  const handleEdit = async (id) => {
    const datetime = format(new Date(),'MMMM dd,yyyy pp');
    const updatePost = {id,title : editTitle, datetime,body:editBody};
    try{
        const response = await api.put(`/posts/${id}`,updatePost)
        setPosts(posts.map(post => post.id===id ? {...response.data}: post));
        setEditTitle('');
        setEditBody('');
        navigate('/')
    }catch(err){
      console.log(`Error: ${err.message}`);
    }
  }

  const handleDelete = async (id) => {
    try{ 
      await api.delete(`/posts/${id}`)
      const postsList = posts.filter(post => post.id!==id);
      setPosts(postsList);
      navigate('/')
    }catch(err) {
      console.log(`Error: ${err.message}`);
    }
  }

  return (
    <DataContext.Provider value={{
        width,
        search,setSearch,
        searchResults, fetchError, isLoading,
        handleSubmit,postTitle,setPostTitle,postBody,setPostBody,
        posts,handleEdit,editBody,setEditBody,editTitle,setEditTitle,
        handleDelete
    }}>
      {children}
    </DataContext.Provider>
  );
};

export default DataContext;
