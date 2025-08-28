import React from "react";
import { User } from "../types/user";

interface UserListProps {
  users: User[];
  onDelete: (id: number) => void;
}

const UserList: React.FC<UserListProps> = ({ users, onDelete }) => {
  if (users.length === 0) {
    return (
      <div className="empty-state">
        <p>No users found. Add a new user to get started.</p>
      </div>
    );
  }

  return (
    <div className="user-list">
      <div className="list-header">
        <h2>User List</h2>
        <span className="count">{users.length} {users.length === 1 ? 'user' : 'users'}</span>
      </div>
      
      <div className="grid">
        {users.map((user) => (
          <div key={user.id} className="card">
            <div className="avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="details">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <span className={`role ${user.role.toLowerCase()}`}>
                {user.role}
              </span>
            </div>
            <button 
              onClick={() => onDelete(user.id)}
              className="delete-btn"
              title="Delete user"
            >
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      <style>{`
        .empty-state {
          text-align: center;
          padding: 2rem;
          color: #64748b;
        }
        
        .list-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }
        
        .count {
          background: #e2e8f0;
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.875rem;
        }
        
        .grid {
          display: grid;
          gap: 1rem;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        }
        
        .card {
          background: white;
          border-radius: 0.5rem;
          padding: 1.25rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          transition: transform 0.2s;
        }
        
        .card:hover {
          transform: translateY(-2px);
        }
        
        .avatar {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          background: #3b82f6;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          margin-right: 1rem;
          flex-shrink: 0;
        }
        
        .details {
          flex: 1;
          min-width: 0;
        }
        
        .details h3 {
          margin: 0 0 0.25rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        .details p {
          margin: 0 0 0.5rem;
          color: #64748b;
          font-size: 0.875rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        .role {
          display: inline-block;
          padding: 0.2rem 0.6rem;
          font-size: 0.75rem;
          border-radius: 9999px;
          text-transform: capitalize;
        }
        
        .role.admin { background: #dbeafe; color: #1e40af; }
        .role.editor { background: #d1fae5; color: #065f46; }
        .role.viewer { background: #e2e8f0; color: #1e293b; }
        
        .delete-btn {
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          padding: 0.5rem;
          margin-left: 0.5rem;
          border-radius: 0.375rem;
          transition: all 0.2s;
        }
        
        .delete-btn:hover {
          color: #ef4444;
          background: #fee2e2;
        }
        
        .delete-btn svg {
          width: 1.25rem;
          height: 1.25rem;
        }
        
        @media (max-width: 640px) {
          .grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default UserList;
