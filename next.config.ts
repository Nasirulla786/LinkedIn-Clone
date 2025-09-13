import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
images:{
  remotePatterns:[{
    hostname :"**"
  }]
},


experimental:{
  serverActions:{
    bodySizeLimit:'20mb'
  }
}
};

export default nextConfig;
