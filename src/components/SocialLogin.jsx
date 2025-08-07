import React from 'react';
import FacebookLogin from 'react-facebook-login';

const SocialLogin = ({ onSocialLogin }) => {
  const responseFacebook = (response) => {
    if (response.accessToken) {
      onSocialLogin('facebook', response);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center">
        <FacebookLogin
          appId="YOUR_FACEBOOK_APP_ID" // You'll need to replace this with your Facebook App ID
          fields="name,email,picture"
          callback={responseFacebook}
          cssClass="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#1877F2] hover:bg-[#166FE5] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1877F2]"
          icon="fa-facebook"
          textButton="Continue with Facebook"
        />
      </div>
    </div>
  );
};

export default SocialLogin;
