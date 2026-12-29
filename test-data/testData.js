const testData = {
    validUser: {
        username: 'standard_user',
        password: 'secret_sauce'
    },

    invalidPasswordUser: {
        username: 'standard_user',
        password: 'wrong_password'
    },

    invalidUsernameUser: {
        username: 'wrong_user',
        password: 'secret_sauce'
    },

    checkoutDetails: {
        firstName: 'Niranjan',
        lastName: 'Upari',
        postalCode: '590001'
    }
};

module.exports = { testData };