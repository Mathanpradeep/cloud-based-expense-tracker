export const loginUser = (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // Mock authentication check (Ready for bcrypt / Firebase / JWT auth)
    res.status(200).json({
      success: true,
      message: 'Login successful',
      token: 'mock_jwt_token_cloud_exp_trk_2026',
      user: {
        id: 'usr-101',
        name: 'Alex Rivera',
        email: email,
        college: 'Cloud Computing Department',
        storageQuotaUsedMB: 4.2
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Login failed', error: error.message });
  }
};

export const registerUser = (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields'
      });
    }

    res.status(201).json({
      success: true,
      message: 'Account registered successfully',
      token: 'mock_jwt_token_cloud_exp_trk_2026',
      user: {
        id: `usr-${Date.now()}`,
        name,
        email,
        college: 'Cloud Computing Department',
        storageQuotaUsedMB: 0.0
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Registration failed', error: error.message });
  }
};
