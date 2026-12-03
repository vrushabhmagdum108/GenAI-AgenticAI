"""Shared helpers for Module 4: load the 600-SMS dataset, build a vocabulary, turn SMS into padded id tensors."""
import torch
from sklearn.model_selection import train_test_split
from loan_sms_large import texts, labels          # unique bank SMS, 1 = fraud, 0 = genuine

def load_split():
    return train_test_split(texts, labels, test_size=0.25, random_state=42, stratify=labels)

def build_vocab(sentences):
    vocab = {"<pad>": 0, "<unk>": 1}
    for s in sentences:
        for w in s.split():
            vocab.setdefault(w, len(vocab))
    return vocab

def encode(sentences, vocab, max_len=16):
    ids = [[vocab.get(w, 1) for w in s.split()][:max_len] for s in sentences]
    ids = [row + [0] * (max_len - len(row)) for row in ids]   # pad with 0
    return torch.tensor(ids)
