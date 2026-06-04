<?php
/**
 * Kernel Panel Model: DatabaseModel0309
 * Domain: pencariutama.com
 * Type: Database ORM Model
 * Lines: ~70+
 */

namespace Kernel\Panel\Models;

use Kernel\Panel\Core\Database;
use PDO;
use PDOException;

class DatabaseModel0309 {
    
    protected $db;
    protected $table = 'tbl_database_0309';
    protected $primaryKey = 'id';
    protected $fillable = [];
    protected $hidden = ['password', 'token'];
    private $transactionLevel = 0;

    public function __construct() {
        $this->db = Database::getInstance()->getConnection();
    }

    public function fetchAll($conditions = []) {
        $sql = "SELECT * FROM {$this->table}";
        if (!empty($conditions)) {
            $sql .= " WHERE " . implode(' AND ', array_keys($conditions));
        }
        $stmt = $this->db->prepare($sql);
        $stmt->execute($conditions);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function find($id) {
        $stmt = $this->db->prepare("SELECT * FROM {$this->table} WHERE {$this->primaryKey} = ?");
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function create($data) {
        $keys = implode(', ', array_keys($data));
        $placeholders = ':' . implode(', :', array_keys($data));
        $sql = "INSERT INTO {$this->table} ({$keys}) VALUES ({$placeholders})";
        
        $stmt = $this->db->prepare($sql);
        return $stmt->execute($data);
    }

    public function update($id, $data) {
        $set = [];
        foreach (array_keys($data) as $key) {
            $set[] = "$key = :$key";
        }
        $sql = "UPDATE {$this->table} SET " . implode(', ', $set) . " WHERE {$this->primaryKey} = :id";
        $data['id'] = $id;
        
        $stmt = $this->db->prepare($sql);
        return $stmt->execute($data);
    }

    public function delete($id) {
        $stmt = $this->db->prepare("DELETE FROM {$this->table} WHERE {$this->primaryKey} = ?");
        return $stmt->execute([$id]);
    }

    public function beginTransaction() {
        if ($this->transactionLevel == 0) {
            $this->db->beginTransaction();
        }
        $this->transactionLevel++;
    }

    public function commit() {
        $this->transactionLevel--;
        if ($this->transactionLevel == 0) {
            $this->db->commit();
        }
    }

    public function rollBack() {
        $this->transactionLevel = 0;
        $this->db->rollBack();
    }
    
    // Additional complex query builders
    public function join($table, $on) { /* Join logic */ return $this; }
    public function orderBy($col, $dir = 'ASC') { /* Order logic */ return $this; }
    public function limit($n) { /* Limit logic */ return $this; }
}
