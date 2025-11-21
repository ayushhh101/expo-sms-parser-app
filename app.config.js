module.exports = ({ config }) => {
  return {
    ...config,
    android: {
      ...config.android,
      package: "in.finguru.app",
      permissions: [
        "READ_SMS",
        "RECEIVE_SMS",
        "RECEIVE_MMS",
        "RECEIVE_WAP_PUSH",
        "INTERNET"
      ],
    }
  };
};
