import { useState } from "react";
import blog3 from "../../assets/blog/blogImage3.jpg";
import { navigationZero } from "../../data/data0";
import { Link } from "react-router-dom";
import { FiChevronDown } from "react-icons/fi";
const Blog = () => {
  const [openBlog, setOpenBlog] = useState(false);
  const blogData = navigationZero.find((data) => data.label === "Blog");
  return (
    <>
      <div
        onMouseEnter={() => {
          setOpenBlog(true);
        }}
        onMouseLeave={() => {
          setOpenBlog(false);
        }}
      >
        <div className="flex items-center gap-1">
        <span className=" relative"><button>Blog</button></span>
        <span><FiChevronDown className="mt-[2px]" /></span></div>
        {openBlog && (
          <div className=" h-[600px] w-[90%] absolute top-24  left-16 z-50 pt-10">
            <div className="h-[100%] w-[100%] bg-white flex justify-between pe-3 animate__animated animate__fadeIn">
              {blogData.blogPosts.map((blogPost, index) => (
                <div key={index} className=" p-2 rounded-lg">
                  <div className="w-[400px] h-[250px] object-contain rounded-md relative overflow-hidden">
                    <img
                      className="w-[100%] h-[100%] block py-2 absolute top-0 transition-all inset-0 rounded-lg ease-in-out duration-500 hover:scale-110"
                      src={blogPost.image}
                      alt="blog1"
                    />
                  </div>
                  <div>
                  <h3 className="text-black pt-1 pb-1">{blogPost.title}</h3>
                    <p className="text-xs">{blogPost.shortDiscription}</p>
                    <h4 className="text-black">{blogPost.category}</h4>
                    <ul className="text-xs">
                      {blogPost.links.map((link, index) => (
                        <li key={index} className="p-1">
                          <Link to={link.url}>{link.name}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
              <div className="w-[350px] h-[470px] relative overflow-hidden rounded-lg">
                <img 
                className="h-[100%] w-[100%] object-cover absolute top-0 transition-all inset-0 rounded-lg ease-in-out duration-500 hover:scale-110" 
                src={blogData.blogBanner}
                 alt="banner" />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
export default Blog;
