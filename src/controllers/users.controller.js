// Remova o express e o router daqui
const me = async (req, res) => {
    try {
        // Supondo que você queira retornar os dados do usuário logado
        res.status(200).json(req.user); 
    } catch (error) {
        res.status(500).json({ message: "Erro ao buscar usuário" });
    }
};

// Exporte a função
module.exports = { me };
