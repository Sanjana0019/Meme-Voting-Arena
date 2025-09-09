const axios = require('axios');

// Base URL for API
const API_URL = process.env.API_URL || 'http://localhost:5000/api';

// Test user credentials
const testUser = {
  username: 'testuser',
  email: 'test@example.com',
  password: 'password123',
};

let token = '';
let userId = '';
let memeId = '';

// Helper function to log responses
const logResponse = (title, response) => {
  console.log(`\n===== ${title} =====`);
  console.log('Status:', response.status);
  console.log('Data:', JSON.stringify(response.data, null, 2));
};

// Test API endpoints
const testAPI = async () => {
  try {
    console.log('\n🚀 Starting API tests...');

    // 1. Register user
    console.log('\n1. Testing user registration...');
    try {
      const registerRes = await axios.post(`${API_URL}/auth/register`, testUser);
      logResponse('Register User', registerRes);
      token = registerRes.data.token;
      userId = registerRes.data.user._id;
    } catch (error) {
      console.log('Registration failed. User might already exist. Trying login...');
      
      // Try login instead
      const loginRes = await axios.post(`${API_URL}/auth/login`, {
        email: testUser.email,
        password: testUser.password,
      });
      logResponse('Login User', loginRes);
      token = loginRes.data.token;
      userId = loginRes.data.user._id;
    }

    // 2. Get current user
    console.log('\n2. Testing get current user...');
    const meRes = await axios.get(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    logResponse('Get Current User', meRes);

    // 3. Create a meme
    console.log('\n3. Testing create meme...');
    const createMemeRes = await axios.post(
      `${API_URL}/memes`,
      {
        imageUrl: 'https://images.unsplash.com/photo-1605706275526-ded7b77e5e44',
        caption: 'Test meme from API test',
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    logResponse('Create Meme', createMemeRes);
    memeId = createMemeRes.data.data.id || createMemeRes.data.data._id;

    // 4. Get all memes
    console.log('\n4. Testing get all memes...');
    const getAllMemesRes = await axios.get(`${API_URL}/memes`);
    logResponse('Get All Memes', getAllMemesRes);

    // 5. Get single meme
    console.log('\n5. Testing get single meme...');
    const getMemeRes = await axios.get(`${API_URL}/memes/${memeId}`);
    logResponse('Get Single Meme', getMemeRes);

    // 6. Vote on meme
    console.log('\n6. Testing vote on meme...');
    const voteRes = await axios.put(
      `${API_URL}/memes/${memeId}/vote`,
      { voteType: 'up' },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    logResponse('Vote on Meme', voteRes);

    // 7. Get leaderboard
    console.log('\n7. Testing get leaderboard...');
    const leaderboardRes = await axios.get(`${API_URL}/memes/leaderboard`);
    logResponse('Get Leaderboard', leaderboardRes);

    // 8. Get user profile
    console.log('\n8. Testing get user profile...');
    const userProfileRes = await axios.get(`${API_URL}/users/${userId}`);
    logResponse('Get User Profile', userProfileRes);

    // 9. Get user memes
    console.log('\n9. Testing get user memes...');
    const userMemesRes = await axios.get(`${API_URL}/users/${userId}/memes`);
    logResponse('Get User Memes', userMemesRes);

    // 10. Delete meme
    console.log('\n10. Testing delete meme...');
    const deleteRes = await axios.delete(`${API_URL}/memes/${memeId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    logResponse('Delete Meme', deleteRes);

    console.log('\n✅ All API tests completed successfully!');
  } catch (error) {
    console.error('\n❌ Error during API testing:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
    }
  }
};

// Run tests
testAPI();