// import { ConnectionsService } from '../services/connections';
// import { AuthService } from '../services/auth';
// import { LoadingManager } from '../utils/loading';

// export class ConnectionsPage {
//   private currentUser: any = null;
//   private connections: any[] = [];

//   async render() {
//     await this.loadData();
    
//     const mainContent = document.getElementById('main-content');
//     if (!mainContent) return;

//     mainContent.innerHTML = `
//       <div class="container py-5">
//         <div class="row">
//           <div class="col-lg-10 mx-auto">
//             <h2 class="fw-bold mb-4">My Connections</h2>
            
//             <!-- Connection Status Tabs -->
//             <ul class="nav nav-tabs mb-4" id="connectionTabs" role="tablist">
//               <li class="nav-item" role="presentation">
//                 <button class="nav-link active" id="all-tab" data-bs-toggle="tab" data-bs-target="#all" type="button" role="tab">
//                   All Connections <span class="badge bg-secondary ms-2">${this.connections.length}</span>
//                 </button>
//               </li>
//               <li class="nav-item" role="presentation">
//                 <button class="nav-link" id="pending-tab" data-bs-toggle="tab" data-bs-target="#pending" type="button" role="tab">
//                   Pending <span class="badge bg-warning ms-2">${this.connections.filter(c => c.status === 'pending').length}</span>
//                 </button>
//               </li>
//               <li class="nav-item" role="presentation">
//                 <button class="nav-link" id="accepted-tab" data-bs-toggle="tab" data-bs-target="#accepted" type="button" role="tab">
//                   Accepted <span class="badge bg-success ms-2">${this.connections.filter(c => c.status === 'accepted').length}</span>
//                 </button>
//               </li>
//               <li class="nav-item" role="presentation">
//                 <button class="nav-link" id="completed-tab" data-bs-toggle="tab" data-bs-target="#completed" type="button" role="tab">
//                   Completed <span class="badge bg-primary ms-2">${this.connections.filter(c => c.status === 'completed').length}</span>
//                 </button>
//               </li>
//             </ul>
            
//             <!-- Tab Content -->
//             <div class="tab-content" id="connectionTabsContent">
//               <div class="tab-pane fade show active" id="all" role="tabpanel">
//                 ${this.renderConnections(this.connections)}
//               </div>
//               <div class="tab-pane fade" id="pending" role="tabpanel">
//                 ${this.renderConnections(this.connections.filter(c => c.status === 'pending'))}
//               </div>
//               <div class="tab-pane fade" id="accepted" role="tabpanel">
//                 ${this.renderConnections(this.connections.filter(c => c.status === 'accepted'))}
//               </div>
//               <div class="tab-pane fade" id="completed" role="tabpanel">
//                 ${this.renderConnections(this.connections.filter(c => c.status === 'completed'))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
      
//       ${this.renderReviewModal()}
//     `;

//     this.setupEventListeners();
//   }

//   private async loadData() {
//     this.currentUser = await AuthService.getCurrentUser();
    
//     if (this.currentUser) {
//       const { data } = await ConnectionsService.getUserConnections(this.currentUser.id);
//       this.connections = data || [];
//     }
//   }

//   private renderConnections(connections: any[]) {
//     if (connections.length === 0) {
//       return `
//         <div class="card border-0 shadow-sm">
//           <div class="card-body text-center py-5">
//             <h5 class="text-muted">No connections found</h5>
//             <p class="text-muted">Start by browsing skills and making connections!</p>
//             <a href="#" onclick="window.router.navigate('/browse')" class="btn btn-primary">
//               Browse Skills
//             </a>
//           </div>
//         </div>
//       `;
//     }

//     return `
//       <div class="row g-4">
//         ${connections.map(connection => this.renderConnectionCard(connection)).join('')}
//       </div>
//     `;
//   }

//   private renderConnectionCard(connection: any) {
//     const isRequester = connection.requester_id === this.currentUser.id;
//     const otherUser = isRequester ? connection.provider : connection.requester;
//     const role = isRequester ? 'Requester' : 'Provider';
    
//     return `
//       <div class="col-md-6 col-lg-4">
//         <div class="card h-100 border-0 shadow-sm">
//           <div class="card-body">
//             <!-- Connection Status -->
//             <div class="d-flex justify-content-between align-items-start mb-3">
//               <span class="badge bg-${this.getStatusColor(connection.status)}">${connection.status}</span>
//               <small class="text-muted">${role}</small>
//             </div>
            
//             <!-- Other User Info -->
//             <div class="d-flex align-items-center mb-3">
//               <img src="${otherUser?.image_url || 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100'}" 
//                    alt="${otherUser?.name}" 
//                    class="rounded-circle me-3" 
//                    style="width: 40px; height: 40px; object-fit: cover;">
//               <div>
//                 <h6 class="mb-0">${otherUser?.name || 'Anonymous'}</h6>
//                 <small class="text-muted">${connection.skills?.category}</small>
//               </div>
//             </div>
            
//             <!-- Skill Info -->
//             <h5 class="card-title">${connection.skills?.title}</h5>
//             <p class="card-text text-muted small">${connection.skills?.description?.substring(0, 100)}...</p>
            
//             <!-- Actions -->
//             <div class="mt-auto">
//               <div class="d-flex justify-content-between align-items-center">
//                 <small class="text-muted">${new Date(connection.created_at).toLocaleDateString()}</small>
//                 <div class="btn-group-sm">
//                   ${this.renderConnectionActions(connection, isRequester)}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     `;
//   }

//   private renderConnectionActions(connection: any, isRequester: boolean) {
//     const actions = [];

//     if (connection.status === 'pending') {
//       if (!isRequester) {
//         actions.push(`
//           <button class="btn btn-sm btn-success me-1" onclick="window.connectionsPage.updateConnection('${connection.id}', 'accepted')">
//             Accept
//           </button>
//           <button class="btn btn-sm btn-danger" onclick="window.connectionsPage.updateConnection('${connection.id}', 'rejected')">
//             Reject
//           </button>
//         `);
//       } else {
//         actions.push(`<small class="text-muted">Waiting for response</small>`);
//       }
//     } else if (connection.status === 'accepted') {
//       actions.push(`
//         <button class="btn btn-sm btn-primary" onclick="window.connectionsPage.updateConnection('${connection.id}', 'completed')">
//           Mark Complete
//         </button>
//       `);
//     } else if (connection.status === 'completed') {
//       actions.push(`
//         <button class="btn btn-sm btn-outline-primary" onclick="window.connectionsPage.openReviewModal('${connection.id}')">
//           Add Review
//         </button>
//       `);
//     }

//     return actions.join('');
//   }

//   private renderReviewModal() {
//     return `
//       <div class="modal fade" id="reviewModal" tabindex="-1">
//         <div class="modal-dialog">
//           <div class="modal-content">
//             <div class="modal-header">
//               <h5 class="modal-title">Add Review</h5>
//               <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
//             </div>
//             <div class="modal-body">
//               <form id="review-form">
//                 <div class="mb-3">
//                   <label for="rating" class="form-label">Rating</label>
//                   <select class="form-select" id="rating" required>
//                     <option value="">Select rating</option>
//                     <option value="5">5 - Excellent</option>
//                     <option value="4">4 - Good</option>
//                     <option value="3">3 - Average</option>
//                     <option value="2">2 - Fair</option>
//                     <option value="1">1 - Poor</option>
//                   </select>
//                 </div>
                
//                 <div class="mb-3">
//                   <label for="comment" class="form-label">Comment</label>
//                   <textarea class="form-control" id="comment" rows="4" placeholder="Share your experience..."></textarea>
//                 </div>
                
//                 <input type="hidden" id="connection-id">
//               </form>
//             </div>
//             <div class="modal-footer">
//               <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
//               <button type="button" class="btn btn-primary" onclick="window.connectionsPage.saveReview()">Submit Review</button>
//             </div>
//           </div>
//         </div>
//       </div>
//     `;
//   }

//   private setupEventListeners() {
//     // Make this instance available globally for modal callbacks
//     (window as any).connectionsPage = this;
//   }

//   private getStatusColor(status: string): string {
//     switch (status) {
//       case 'pending': return 'warning';
//       case 'accepted': return 'success';
//       case 'completed': return 'primary';
//       case 'rejected': return 'danger';
//       default: return 'secondary';
//     }
//   }

//   async updateConnection(connectionId: string, status: string) {
//     try {
//       const { data, error } = await ConnectionsService.updateConnection(connectionId, status);
      
//       if (error) {
//         alert('Error updating connection: ' + error.message);
//         return;
//       }

//       await this.render();
//     } catch (error) {
//       alert('An unexpected error occurred. Please try again.');
//     }
//   }

//   openReviewModal(connectionId: string) {
//     const modal = document.getElementById('reviewModal') as any;
//     const bsModal = new bootstrap.Modal(modal);
    
//     (document.getElementById('connection-id') as HTMLInputElement).value = connectionId;
//     bsModal.show();
//   }

//   async saveReview() {
//     const saveBtn = document.querySelector('.modal-footer .btn-primary') as HTMLButtonElement;
//     const connectionId = (document.getElementById('connection-id') as HTMLInputElement).value;
//     const rating = (document.getElementById('rating') as HTMLSelectElement).value;
//     const comment = (document.getElementById('comment') as HTMLTextAreaElement).value;

//     if (!rating) {
//       alert('Please select a rating');
//       return;
//     }

//     // Show loading state
//     LoadingManager.showButton(saveBtn, 'Submitting...');

//     try {
//       const { data, error } = await ConnectionsService.createReview({
//         connection_id: connectionId,
//         reviewer_id: this.currentUser.id,
//         rating: parseInt(rating),
//         comment: comment || null
//       });

//       if (error) {
//         alert('Error submitting review: ' + error.message);
//         return;
//       }

//       // Close modal
//       const modal = document.getElementById('reviewModal') as any;
//       const bsModal = bootstrap.Modal.getInstance(modal);
//       bsModal.hide();
      
//       // Reset form
//       (document.getElementById('review-form') as HTMLFormElement).reset();
      
//       alert('Review submitted successfully!');
//     } catch (error) {
//       alert('An unexpected error occurred. Please try again.');
//     } finally {
//       LoadingManager.hideButton(saveBtn, 'Submit Review');
//     }
//   }
// }