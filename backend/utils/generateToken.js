import jwt from "jsonwebtoken";

const generateToken = async (payload) => {
  const secretKey = process.env.JWT_SECRET;
  const options = {
    expiresIn: "7d",
  };
  
  const token = jwt.sign(payload, secretKey, options);
  console.log(token,'token, from generateToken file');
  return token;
};

export default generateToken;