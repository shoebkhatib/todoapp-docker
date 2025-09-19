const GREETING = 'Docker App!';

module.exports = async (req, res) => {
    res.send({
        greeting: GREETING,
    });
};
