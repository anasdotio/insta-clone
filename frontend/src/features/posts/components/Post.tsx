const Post = ({ post }: any) => {
  return (
    <div className="posts">
      <div className="user">
        <img src={post.user.profilePicture} alt={post.user.username} />
        <p>{post.user.username}</p>
      </div>
      <img src={post.imgUrl} alt="" />
      <div className="bottom">
        <p className="caption">{post.caption}</p>
      </div>
    </div>
  );
};

export default Post;
