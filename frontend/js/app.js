// helper to check current user (optional)
async function currentUser(){
  try {
    const res = await fetch('/api/auth/me', {credentials:'include'});
    return await res.json();
  } catch (err) {
    console.error('Error fetching user:', err);
    return { user: null };
  }
}

// Utility function to format dates
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
}

// Utility function to escape HTML
function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Show loading state
function showLoading(element) {
  element.innerHTML = '<div class="loading">Loading...</div>';
}

// Show error message
function showError(element, message) {
  element.innerHTML = `<div class="message message-error">${message}</div>`;
}

// Show success message
function showSuccess(element, message) {
  element.innerHTML = `<div class="message message-success">${message}</div>`;
}
