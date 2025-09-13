import React, { useState } from 'react';
import { Button } from '../ui/button';
import { MessageCircleMore, Repeat, Send, ThumbsUp, ThumbsDown } from 'lucide-react';
import { IpostDocument } from '../../../models/postmodel';
import { useUser } from '@clerk/nextjs';
import CommentInput from './CommentInput';
import ShowAllComments from './ShowAllComments';

const SocialOption = ({ post }: { post: IpostDocument }) => {
  const { user } = useUser();
  const [liked, setLiked] = useState(post.likes?.includes(user?.id || '') || false);
  const [likes, setLikes] = useState(post.likes || []);
  const [error, setError] = useState<string | null>(null);
  const [commentOpen, setCommentOpen] = useState(false);

  const handleLikeDislike = async () => {
    if (!user?.id) {
      setError("You need to be logged in to like posts");
      return;
    }

    // Save previous state for rollback if needed
    const previousLikedState = liked;
    const previousLikesState = [...likes];

    try {
      // Optimistic UI update
      if (liked) {
        setLikes(prev => prev.filter(id => id !== user.id));
      } else {
        setLikes(prev => [...prev, user.id]);
      }
      setLiked(!liked);

      // Send request to backend
      const response = await fetch(`/api/posts/${post._id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId: user.id }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || errorData.message || `Server returned ${response.status}`);
      }

      const result = await response.json();

      if (!result.message) {
        throw new Error('Invalid response from server');
      }
    } catch (err) {
      console.error('Error updating like:', err);

      // Revert optimistic update
      setLiked(previousLikedState);
      setLikes(previousLikesState);

      setError(err instanceof Error ? err.message : 'Failed to update like status');
      setTimeout(() => setError(null), 5000);
    }
  };

  return (
    <div className="p-4 border-t">
      {/* Error message */}
      {error && (
        <div className="mb-3 p-2 bg-red-100 text-red-700 rounded-md text-sm flex justify-between items-center">
          <span>{error}</span>
          <button
            onClick={() => setError(null)}
            className="text-red-800 hover:text-red-900"
          >
            ×
          </button>
        </div>
      )}

      <div className="flex justify-between px-8">
        <div className="flex justify-between items-center mb-2">
          {likes.length > 0 && (
            <p className="text-sm text-blue-500">
              {likes.length} {likes.length === 1 ? 'like' : 'likes'}
            </p>
          )}
          {likes.length === 0 && <div></div>}
        </div>

        <div>
          {post.comments && post.comments.length >= 0 && (
            <p className="text-sm text-blue-500">
              {post.comments.length +  " Comments" || "No comments"}
            </p>
          )}
        </div>
      </div>

      <div className="flex justify-between space-x-2">
        <Button
          onClick={handleLikeDislike}
          variant={liked ? "default" : "ghost"}
          className="flex items-center justify-center gap-1 flex-1"
        >
          {liked ? <ThumbsDown size={18} /> : <ThumbsUp size={18} />}
          <span>{liked ? 'Liked' : 'Like'}</span>
        </Button>

        <Button
          onClick={() => setCommentOpen(!commentOpen)}
          variant="ghost"
          className="flex items-center justify-center gap-1 flex-1"
        >
          <MessageCircleMore size={18} />
          <span>Comment</span>
        </Button>

        <Button variant="ghost" className="flex items-center justify-center gap-1 flex-1">
          <Repeat size={18} />
          <span>Repost</span>
        </Button>

        <Button variant="ghost" className="flex items-center justify-center gap-1 flex-1">
          <Send size={18} />
          <span>Share</span>
        </Button>
      </div>

      {commentOpen && (
        <div className="p-4">
          <CommentInput postId={post._id} />
          <ShowAllComments post={post} />
        </div>
      )}
    </div>
  );
};

export default SocialOption;
