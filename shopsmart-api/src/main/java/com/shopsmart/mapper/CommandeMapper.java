package com.shopsmart.mapper;

import com.shopsmart.dto.CommandeResponseDTO;
import com.shopsmart.dto.LigneCommandeResponseDTO;
import com.shopsmart.entity.Commande;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
public class CommandeMapper {

    public CommandeResponseDTO toResponse(Commande c) {
        List<LigneCommandeResponseDTO> lignes = c.getLignes().stream()
                .map(l -> new LigneCommandeResponseDTO(
                        l.getProduit().getId(),
                        l.getProduit().getNom(),
                        l.getQuantite(),
                        l.getPrixUnitaire(),
                        l.getPrixUnitaire().multiply(BigDecimal.valueOf(l.getQuantite()))))
                .toList();

        BigDecimal total = lignes.stream()
                .map(LigneCommandeResponseDTO::sousTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new CommandeResponseDTO(
                c.getId(), c.getDateCommande(), c.getStatut(),
                c.getClient().getId(),
                c.getClient().getPrenom() + " " + c.getClient().getNom(),
                lignes, total);
    }
}