class Sorvete {
    constructor(codigo, nome, descricao, quantidade_estoque, ativo, valor, data_cadastro, tamanho, tamanho_nome) {
        this.codigo = codigo;
        this.nome = nome;
        this.descricao = descricao;
        this.quantidade_estoque = quantidade_estoque;
        this.ativo = ativo;
        this.valor = valor;
        this.data_cadastro = data_cadastro;
        this.tamanho = tamanho;
        this.tamanho_nome = tamanho_nome;
    }
}

module.exports = Sorvete;