package com.gestaofinanceirapessoal.services;

import com.gestaofinanceirapessoal.domains.*;
import com.gestaofinanceirapessoal.domains.enums.Status;
import com.gestaofinanceirapessoal.domains.enums.TipoConta;
import com.gestaofinanceirapessoal.domains.enums.TipoTransacao;
import com.gestaofinanceirapessoal.repositories.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
public class DBService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PasswordEncoder encoder;

    public void initDB() {

        Usuario user1 = new Usuario(null, "96832635001", "Adm",
                "adm@email.com", encoder.encode("0000"), LocalDate.now());

        Usuario user2 = new Usuario(null, "17647287001", "Teste",
                "teste@email.com", encoder.encode("0000"), LocalDate.now());

        usuarioRepository.save(user1);
        usuarioRepository.save(user2);

    }
}
