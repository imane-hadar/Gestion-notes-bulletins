<?php

namespace App\Services;

class MoyenneService{

public function calculerMoyenne($notes){
    $total=0;
    $totalCoefficient=0;
    foreach($notes as $note){
      $total+=$note->note*$note->module->coefficient;  
      $totalCoefficient+=$note->module->coefficient;
    }
    if ($totalCoefficient == 0){
        return 0;
    }


   return $total/$totalCoefficient;
}

}
