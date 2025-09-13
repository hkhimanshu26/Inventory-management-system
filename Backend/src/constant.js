class PUBLIC_DATA {
    static port = Process.env.PORT || 4000
static mongo_uri = Process.env.MONGO_URI || `mongodb://localhost/inventory`
}
module.exports = {
    PUBLIC_DATA
}