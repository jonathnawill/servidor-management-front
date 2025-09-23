import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  
  static emailValidator(control: AbstractControl): ValidationErrors | null {
    const email = control.value;
    if (!email) return null;
    
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email) ? null : { invalidEmail: true };
  }

  static idadeValidator(minAge: number = 18, maxAge: number = 75): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const dataNascimento = control.value;
      if (!dataNascimento) return null;

      const hoje = new Date();
      const nascimento = new Date(dataNascimento);
      const idade = hoje.getFullYear() - nascimento.getFullYear();
      const mesAtual = hoje.getMonth();
      const mesNascimento = nascimento.getMonth();

      let idadeCalculada = idade;
      if (mesAtual < mesNascimento || (mesAtual === mesNascimento && hoje.getDate() < nascimento.getDate())) {
        idadeCalculada--;
      }

      if (idadeCalculada < minAge || idadeCalculada > maxAge) {
        return { 
          idadeInvalida: { 
            min: minAge, 
            max: maxAge, 
            atual: idadeCalculada 
          } 
        };
      }

      return null;
    };
  }

  static nomeValidator(control: AbstractControl): ValidationErrors | null {
    const nome = control.value;
    if (!nome) return null;
    
    const nomeRegex = /^[a-zA-ZÀ-ÿ\s]{2,100}$/;
    return nomeRegex.test(nome) ? null : { invalidNome: true };
  }

  static siglaValidator(control: AbstractControl): ValidationErrors | null {
    const sigla = control.value;
    if (!sigla) return null;
    
    const siglaRegex = /^[A-Z]{2,10}$/;
    return siglaRegex.test(sigla) ? null : { invalidSigla: true };
  }
}



