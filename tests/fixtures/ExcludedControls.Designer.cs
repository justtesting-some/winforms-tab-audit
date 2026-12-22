// Synthetic designer-style test fixture.
partial class ExcludedControls
{
    private void InitializeComponent()
    {
        this.active = new System.Windows.Forms.TextBox();
        this.inactive = new System.Windows.Forms.TextBox();
        this.hidden = new System.Windows.Forms.Panel();
        this.child = new System.Windows.Forms.TextBox();
        this.label = new System.Windows.Forms.Label();
        this.active.TabIndex = 0;
        this.inactive.TabIndex = 0;
        this.inactive.TabStop = false;
        this.hidden.Visible = false;
        this.hidden.Controls.Add(this.child);
        this.Controls.AddRange(new System.Windows.Forms.Control[] {
            this.active, this.inactive, this.hidden, this.label
        });
    }
}
