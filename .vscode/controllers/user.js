const { PrismaClient } = require('../generated/prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcrypt');

module.exports = {
    get: async (req, res) => {
        try {
            const {search, limit = 10, page = 1} = req.query;

            const offset = (Number(page) - 1) * Number(limit);
            
            const user = await prisma.user.findMany({
                where: {
                    OR: [
                        { username: { contains: search || "" } },
                        { email: { contains: search || "" } },
                    ],
                },
                skip: offset,
                take: Number(limit),
            });

            const total_data = await prisma.user.count({
                where: {
                    OR: [
                        { username: {contains: search || ""} },
                        { email: { contains: search || ""} },
                    ],
                },
            });

            res.json({
                data: user,
                total: total_data,
                page: Number(page),
                limit: Number(limit),
            });

        } catch (error) {
            res.status(500).json({ message: error.message });
        } 
    },
};
return res.json({
                status: true,
                message: "Data Pengguna Berhasil Ditampilkan",
                data: user,
                pagination: {
                    total_data,
                    total_page: Math.ceil(total_data / Number(limit)),
                    page: Number(page),
                    limit: Number(limit),
                },
            });
    {
        {cath(error) {
            return res.status(500).json({ 
                status: false,
              });
         }
      } 
    }
      